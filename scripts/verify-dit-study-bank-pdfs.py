"""Verify the shared MCQ-only publications, including every DIT bank."""
import runpy
from pathlib import Path
runpy.run_path(str(Path(__file__).with_name("verify-mcq-only-pdfs.py")),run_name="__main__")
