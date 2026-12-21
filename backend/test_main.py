"""Run with python -m unittest test_main from backend, after installing requirements."""
import sys
import unittest
from types import SimpleNamespace
from unittest.mock import Mock, patch

# Allow offline tests even without the provider SDK.
try:
    import groq
except ImportError:
    sys.modules["groq"] = SimpleNamespace(Groq=Mock())

from fastapi.testclient import TestClient
import main


class PortfolioAPITests(unittest.TestCase):
    def setUp(self):
        main.requests_window.clear()
        main.app.state.client = Mock()
        main.app.state.resume = main.Resume(name="Test Candidate", skills=["Python"])
        self.client = TestClient(main.app)

    def test_chat_returns_answer(self):
        with patch("main.ask_candidate", return_value="Python is listed.") as ask:
            response = self.client.post("/chat", json={"question": "  What skills?  "})
            self.assertEqual(response.status_code, 200)
            self.assertEqual(response.json(), {"answer": "Python is listed."})
            self.assertEqual(ask.call_args.args[1], "What skills?")

    def test_validation(self):
        for question in ("", "   ", "a" * 1001):
            self.assertEqual(self.client.post("/chat", json={"question": question}).status_code, 422)

    def test_rate_limit(self):
        with patch("main.RATE_LIMIT", 1), patch("main.ask_candidate", return_value="Answer"):
            self.assertEqual(self.client.post("/chat", json={"question": "Test?"}).status_code, 200)
            self.assertEqual(self.client.post("/chat", json={"question": "Test?"}).status_code, 429)

    def test_provider_error(self):
        with patch("main.ask_candidate", side_effect=RuntimeError("private upstream detail")):
            response = self.client.post("/chat", json={"question": "Test?"})
            self.assertEqual(response.status_code, 502)
            self.assertNotIn("private upstream detail", response.text)

    def test_cors(self):
        response = self.client.options("/chat", headers={
            "Origin": "http://localhost:5173", "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type",
        })
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.headers["access-control-allow-origin"], "http://localhost:5173")

    def test_parser(self):
        client = Mock()
        client.chat.completions.create.return_value = SimpleNamespace(
            choices=[SimpleNamespace(message=SimpleNamespace(content='{"name":"Test","skills":["Python"]}'))])
        resume = main.parse_resume(client, "Test: Python")
        self.assertEqual(resume.skills, ["Python"])
        self.assertEqual(resume.education, [])

    def test_health(self):
        self.assertEqual(self.client.get("/health").json(), {"status": "ok"})


if __name__ == "__main__":
    unittest.main()
