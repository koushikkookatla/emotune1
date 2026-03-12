from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from supabase import create_client, Client
import os, json, base64, random, numpy as np, cv2
import onnxruntime as ort
import xgboost as xgb
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Emotune Core API", version="3.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- SUPABASE ---
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# --- LOAD AI MODELS ---
print("Loading AI Models...")
ort_session = ort.InferenceSession("emotune_vision_perfect.onnx")
xgb_model = xgb.XGBClassifier()
xgb_model.load_model("emotune_xgboost_perfect.json")
with open("emotune_encoders_perfect.json", "r") as f:
    encoders = json.load(f)

# FER-2013 emotion classes (alphabetical order matches folder names)
EMOTION_CLASSES = ['angry', 'disgust', 'fear', 'happy', 'neutral', 'sad', 'surprise']

# --- PLAYLIST POOLS (YouTube Video IDs) ---
PLAYLIST_POOLS = {
    0: ["vRXZj0DzXIA", "OsU0CGZoV8E", "jJL6SKcJTgw", "W3Gwhh9_3kU"],  # Telugu Happy
    1: ["kQ5VOoD2vl0", "RgKAFK5djSk", "Y9m5zNpu8Kw", "hLQl3WQQoQ0"],  # Hindi Happy
    2: ["9bZkp7q19f0", "JGwWNGJdvx8", "LjhCEhWiKXk", "kffacxfA7G4"],  # English Happy
    3: ["8Z8_9r0P8b8", "hjGZLnja1FC", "OPf0YbXqDm0", "CevxZvSJLk8"],  # Telugu Sad
    4: ["hLQl3WQQoQ0", "RgKAFK5djSk", "V1bFr2SWP1I", "0KSOMA3QBU0"],  # Hindi Sad
    5: ["5qap5aO4i9A", "ABBjdBnYoXE", "1ZYbU82GVz4", "Q5mHPo2yDG8"],  # English Sad
    6: ["09LTT0xwdfw", "jJL6SKcJTgw", "vRXZj0DzXIA", "W3Gwhh9_3kU"],  # Telugu Angry
    7: ["Y9m5zNpu8Kw", "kQ5VOoD2vl0", "hLQl3WQQoQ0", "RgKAFK5djSk"],  # Hindi Angry
    8: ["JGwWNGJdvx8", "9bZkp7q19f0", "kffacxfA7G4", "LjhCEhWiKXk"],  # English Angry
    9: ["5qap5aO4i9A", "ABBjdBnYoXE", "4Tr0otuiQuU", "wycjnJ9eTfQ"],  # Neutral/Chill
}

# --- DATA MODELS ---
class EmotionRequest(BaseModel):
    user_id: str
    language_pref: str
    image_base64: str

class HistoryLog(BaseModel):
    user_id: str
    song_id: str
    detected_emotion: str
    interaction: str

class UserAuth(BaseModel):
    email: str
    password: str

class UserPreferences(BaseModel):
    user_id: str
    languages: list
    artists: list

# --- FACE DETECTION & EMOTION ANALYSIS ---
face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')

def analyze_face(base64_string: str) -> str:
    try:
        if "," in base64_string:
            base64_string = base64_string.split(",")[1]
        img_data = base64.b64decode(base64_string)
        nparr = np.frombuffer(img_data, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        if img is None:
            return "neutral"

        # Face detection
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))

        if len(faces) == 0:
            print("⚠️ No face detected, defaulting to neutral")
            return "neutral"

        # Crop the face
        (x, y, w, h) = faces[0]
        face_crop = img[y:y+h, x:x+w]

        # Prepare for 224x224 RGB ResNet model
        img_resized = cv2.resize(face_crop, (224, 224))
        img_rgb = cv2.cvtColor(img_resized, cv2.COLOR_BGR2RGB)
        img_transposed = np.transpose(img_rgb, (2, 0, 1))
        img_normalized = img_transposed.astype(np.float32) / 255.0

        # ImageNet normalization
        mean = np.array([0.485, 0.456, 0.406]).reshape(3, 1, 1)
        std = np.array([0.229, 0.224, 0.225]).reshape(3, 1, 1)
        img_normalized = (img_normalized - mean) / std
        input_tensor = np.expand_dims(img_normalized, axis=0)

        ort_inputs = {ort_session.get_inputs()[0].name: input_tensor}
        ort_outs = ort_session.run(None, ort_inputs)
        pred_idx = np.argmax(ort_outs[0])
        return EMOTION_CLASSES[pred_idx]

    except Exception as e:
        print(f"Vision Error: {e}")
        return "neutral"

# --- ENDPOINTS ---
@app.get("/")
def health_check():
    return {"status": "🟢 Emotune AI Backend is Live!", "version": "3.0.0"}

@app.post("/api/v1/auth/register")
def register_user(auth: UserAuth):
    try:
        response = supabase.auth.sign_up({"email": auth.email, "password": auth.password})
        return {"success": True, "user": {"id": str(response.user.id), "email": response.user.email}}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/v1/auth/login")
def login_user(auth: UserAuth):
    try:
        response = supabase.auth.sign_in_with_password({"email": auth.email, "password": auth.password})
        return {
            "success": True,
            "session": {
                "access_token": response.session.access_token,
                "user": {"id": str(response.user.id), "email": response.user.email}
            }
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail="Invalid credentials")

@app.post("/api/preferences")
def save_preferences(prefs: UserPreferences):
    try:
        supabase.table("profiles").upsert({
            "id": prefs.user_id,
            "languages": prefs.languages,
            "favorite_artists": prefs.artists,
            "updated_at": "now()"
        }).execute()
        return {"success": True, "message": "Preferences saved."}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/recommend")
def get_music_recommendation(request: EmotionRequest):
    detected_emotion = analyze_face(request.image_base64)
    print(f"\n👁️ AI DETECTED: {detected_emotion.upper()}")

    try:
        emo_encoded = encoders["emotions"].index(detected_emotion)
        lang_encoded = encoders["languages"].index(request.language_pref)
    except ValueError:
        emo_encoded = encoders["emotions"].index("neutral")
        lang_encoded = encoders["languages"].index("English")

    input_features = np.array([[emo_encoded, lang_encoded]])
    cluster_id = int(xgb_model.predict(input_features)[0])
    available_songs = PLAYLIST_POOLS.get(cluster_id, PLAYLIST_POOLS[9])
    recommended_song_id = random.choice(available_songs)
    print(f"🎧 Cluster {cluster_id} → Playing: {recommended_song_id}")

    return {
        "success": True,
        "emotion_processed": detected_emotion,
        "recommended_song_id": recommended_song_id,
        "cluster_id": cluster_id
    }

@app.post("/api/log-history")
def log_user_history(log: HistoryLog):
    try:
        supabase.table("listening_history").insert({
            "user_id": log.user_id,
            "song_id": log.song_id,
            "detected_emotion": log.detected_emotion,
            "interaction": log.interaction
        }).execute()
        return {"success": True, "message": "History logged."}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
