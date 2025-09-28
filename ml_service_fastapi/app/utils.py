from io import BytesIO
from PIL import Image

def read_imagefile(file: bytes):
    """Read raw bytes into PIL Image"""
    image = Image.open(BytesIO(file))
    return image
