import os
from werkzeug.utils import secure_filename

# Define the main images folder path
IMAGES_FOLDER = "images"

def save_image(user_id, image_file):

    # Create a user-specific directory if it doesn't exist
    user_folder = os.path.join(IMAGES_FOLDER, str(user_id))
    os.makedirs(user_folder, exist_ok=True)

    # Secure the filename and save the image
    filename = secure_filename(image_file.filename)
    file_path = os.path.join(user_folder, filename)
    image_file.save(file_path)
    
    print(f"Image saved to {file_path}")
    return file_path

# Example usage (assuming 'sample.jpg' is in the same directory)
if __name__ == "__main__":
    class DummyFile:
        """This dummy class mimics a file object for demonstration."""
        filename = "sample.png"
        def save(self, destination):
            with open(self.filename, 'rb') as src:
                with open(destination, 'wb') as dest:
                    dest.write(src.read())

    # Example: replace '1' with user ID and provide a dummy image file
    save_image(1, DummyFile())
