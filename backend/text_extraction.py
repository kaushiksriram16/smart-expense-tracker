from PIL import Image
import pytesseract

def extract_text_from_image(image_path):
    try:
        image = Image.open(image_path)

        text = pytesseract.image_to_string(image)

        print(f"Extracted Text: {text}")
        return text
    except Exception as e:
        print(f"An error occurred: {e}")


# Example usage
if __name__ == "__main__":
    # Use the file path to a sample receipt image
    text = extract_text_from_image("images/1/sample.png")
    print("Final Extracted Text:", text)
