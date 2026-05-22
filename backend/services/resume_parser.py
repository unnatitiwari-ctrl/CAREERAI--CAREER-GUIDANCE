import pdfplumber
import io
from docx import Document


SUPPORTED_EXTENSIONS = {".pdf", ".docx", ".doc", ".txt"}


async def extract_text_from_file(file_content: bytes, filename: str) -> str:
    """Extract text from a PDF, DOCX, or TXT file."""
    ext = _get_extension(filename)

    if ext == ".pdf":
        return _extract_pdf(file_content)
    elif ext in (".docx", ".doc"):
        return _extract_docx(file_content)
    elif ext == ".txt":
        return _extract_txt(file_content)
    else:
        raise ValueError(f"Unsupported file type: {ext}")


def _get_extension(filename: str) -> str:
    """Return the lowercase extension including the dot."""
    idx = filename.rfind(".")
    if idx == -1:
        return ""
    return filename[idx:].lower()


def _extract_pdf(file_content: bytes) -> str:
    """Extract text from a PDF file using pdfplumber."""
    try:
        text_parts = []
        with pdfplumber.open(io.BytesIO(file_content)) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text_parts.append(page_text)

        full_text = "\n\n".join(text_parts)

        if not full_text.strip():
            return "No readable text found in the PDF."

        return full_text
    except Exception as e:
        print(f"PDF extraction error: {e}")
        raise ValueError(f"Could not read PDF: {str(e)}")


def _extract_docx(file_content: bytes) -> str:
    """Extract text from a DOCX file using python-docx."""
    try:
        doc = Document(io.BytesIO(file_content))
        paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
        full_text = "\n\n".join(paragraphs)

        if not full_text.strip():
            return "No readable text found in the document."

        return full_text
    except Exception as e:
        print(f"DOCX extraction error: {e}")
        raise ValueError(f"Could not read DOCX: {str(e)}")


def _extract_txt(file_content: bytes) -> str:
    """Extract text from a plain text file."""
    try:
        for encoding in ("utf-8", "latin-1", "cp1252"):
            try:
                text = file_content.decode(encoding)
                break
            except UnicodeDecodeError:
                continue
        else:
            text = file_content.decode("utf-8", errors="replace")

        if not text.strip():
            return "No readable text found in the file."

        return text
    except Exception as e:
        print(f"TXT extraction error: {e}")
        raise ValueError(f"Could not read text file: {str(e)}")


# ── Backward-compatible alias (used by chat route) ──
async def extract_text_from_pdf(file_content: bytes) -> str:
    """Legacy wrapper — extracts text from PDF only."""
    return _extract_pdf(file_content)
