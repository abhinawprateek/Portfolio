import sys

try:
    import PyPDF2
except ImportError:
    print("PyPDF2 not installed")
    sys.exit(1)

def read_pdf(file_path):
    try:
        with open(file_path, 'rb') as file:
            reader = PyPDF2.PdfReader(file)
            text = ""
            for page in reader.pages:
                text += page.extract_text() + "\n"
            with open("resume_text.txt", "w", encoding="utf-8") as f:
                f.write(text)
            print("Successfully extracted to resume_text.txt")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    read_pdf("public/resume.pdf")
