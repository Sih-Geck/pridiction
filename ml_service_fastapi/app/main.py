import os
from io import BytesIO
from PIL import Image
import torch
import torch.nn as nn
from torchvision import transforms, models
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

# -----------------------
# Device
# -----------------------
if torch.backends.mps.is_available():
    device = torch.device("mps")
elif torch.cuda.is_available():
    device = torch.device("cuda")
else:
    device = torch.device("cpu")
print("✅ Using device:", device)

# -----------------------
# Config
# -----------------------
MODEL_PATH = os.getenv("MODEL_PATH", "models/resnet50_best.pth")
NUM_CLASSES = 41

# -----------------------
# Load model (same architecture)
# -----------------------
model = models.resnet50(weights=None)
model.fc = nn.Linear(model.fc.in_features, NUM_CLASSES)

try:
    state = torch.load(MODEL_PATH, map_location=device)
    model.load_state_dict(state)
    print(f"✅ Model loaded successfully from {MODEL_PATH}")
except Exception as e:
    print(f"⚠️ Failed to load model from {MODEL_PATH}: {e}")

model.to(device)
model.eval()

# -----------------------
# Transform
# -----------------------
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406],
                         [0.229, 0.224, 0.225])
])

# -----------------------
# Class names & breed info
# -----------------------
class_names = [
    "Murrah","Brown_Swiss","Kangayam","Pulikulam","Sahiwal","Jaffrabadi","khillari","Ayrshire","kherigarh",
    "Nili_Ravi","Malnad_gidda","Jersey","Surti","Nagori","Bhadawari","Hariana","Vechur","Ongole","Krishna_Valley",
    "Guernsey","Red_Dane","Toda","Holstein_Friesian","kenkatha","Umblachery","Gir","Amritmahal","Hallikar",
    "Kasargod","Banni","Nagpuri","Deoni","Rathi","Nimari","Tharparkar","Alambadi","Bargur","Mehsana","Red_Sindhi",
    "Kankrej","Dangi"
]

breed_info = {
    "Murrah": {"origin": "India (Haryana)", "type": "Buffalo"},
    "Brown_Swiss": {"origin": "Switzerland", "type": "Cow"},
    "Kangayam": {"origin": "India (Tamil Nadu)", "type": "Cow"},
    "Pulikulam": {"origin": "India (Tamil Nadu)", "type": "Cow"},
    "Sahiwal": {"origin": "India/Pakistan (Punjab region)", "type": "Cow"},
    "Jaffrabadi": {"origin": "India (Gujarat)", "type": "Buffalo"},
    "khillari": {"origin": "India (Maharashtra)", "type": "Cow"},
    "Ayrshire": {"origin": "Scotland", "type": "Cow"},
    "kherigarh": {"origin": "India (Uttar Pradesh)", "type": "Cow"},
    "Nili_Ravi": {"origin": "Pakistan", "type": "Buffalo"},
    "Malnad_gidda": {"origin": "India (Karnataka)", "type": "Cow"},
    "Jersey": {"origin": "Jersey Island, UK", "type": "Cow"},
    "Surti": {"origin": "India (Gujarat)", "type": "Buffalo"},
    "Nagori": {"origin": "India (Rajasthan)", "type": "Cow"},
    "Bhadawari": {"origin": "India (Uttar Pradesh, Madhya Pradesh)", "type": "Buffalo"},
    "Hariana": {"origin": "India (Haryana)", "type": "Cow"},
    "Vechur": {"origin": "India (Kerala)", "type": "Cow"},
    "Ongole": {"origin": "India (Andhra Pradesh)", "type": "Cow"},
    "Krishna_Valley": {"origin": "India (Karnataka)", "type": "Cow"},
    "Guernsey": {"origin": "Guernsey (Channel Islands)", "type": "Cow"},
    "Red_Dane": {"origin": "Denmark", "type": "Cow"},
    "Toda": {"origin": "India (Tamil Nadu)", "type": "Buffalo"},
    "Holstein_Friesian": {"origin": "Netherlands/Germany", "type": "Cow"},
    "kenkatha": {"origin": "India (Uttar Pradesh, Madhya Pradesh)", "type": "Cow"},
    "Umblachery": {"origin": "India (Tamil Nadu)", "type": "Cow"},
    "Gir": {"origin": "India (Gujarat)", "type": "Cow"},
    "Amritmahal": {"origin": "India (Karnataka)", "type": "Cow"},
    "Hallikar": {"origin": "India (Karnataka)", "type": "Cow"},
    "Kasargod": {"origin": "India (Kerala)", "type": "Cow"},
    "Banni": {"origin": "India (Gujarat)", "type": "Cow"},
    "Nagpuri": {"origin": "India (Maharashtra)", "type": "Buffalo"},
    "Deoni": {"origin": "India (Maharashtra)", "type": "Cow"},
    "Rathi": {"origin": "India (Rajasthan)", "type": "Cow"},
    "Nimari": {"origin": "India (Madhya Pradesh)", "type": "Cow"},
    "Tharparkar": {"origin": "India (Rajasthan/Sindh)", "type": "Cow"},
    "Alambadi": {"origin": "India (Tamil Nadu)", "type": "Cow"},
    "Bargur": {"origin": "India (Tamil Nadu)", "type": "Cow"},
    "Mehsana": {"origin": "India (Gujarat)", "type": "Buffalo"},
    "Red_Sindhi": {"origin": "Pakistan (Sindh)", "type": "Cow"},
    "Kankrej": {"origin": "India (Gujarat)", "type": "Cow"},
    "Dangi": {"origin": "India (Maharashtra)", "type": "Cow"}
}

# -----------------------
# FastAPI app
# -----------------------
app = FastAPI(title="Cattle Breed Classifier")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

@app.get("/health")
async def health():
    return {"status": "ok", "device": str(device)}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    """
    Expects multipart/form-data with key name 'file' containing the image.
    Returns JSON: { breed, origin, type }
    """
    try:
        contents = await file.read()
        img = Image.open(BytesIO(contents)).convert("RGB")
        img_t = transform(img).unsqueeze(0).to(device)
        with torch.no_grad():
            outputs = model(img_t)
            _, predicted = torch.max(outputs, 1)

        breed = class_names[predicted.item()]
        info = breed_info.get(breed, {"origin": "Unknown", "type": "Unknown"})

        return {"breed": breed, "origin": info["origin"], "type": info["type"]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {e}")

# -----------------------
# Entry (for direct run)
# -----------------------
if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
