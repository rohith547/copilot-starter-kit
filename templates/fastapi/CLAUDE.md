# FastAPI App — Copilot Instructions

## Stack
- Python 3.11+
- FastAPI
- Pydantic v2
- SQLAlchemy (if DB needed)
- Deployed to Railway / Fly.io

## Structure
```
app/
  main.py         — FastAPI app entry point (thin)
  routers/        — route modules, one file per domain
  services/       — business logic
  models/         — Pydantic models (request/response)
  db/             — database models + session (if needed)
requirements.txt
.env.example
```

## Rules
- Type hints everywhere — no bare functions without types
- Pydantic models for all request/response validation
- Route handlers are thin — business logic lives in services/
- Use `async def` for all route handlers
- Error handling: raise `HTTPException` with status code + detail
- All config via environment variables (use `pydantic-settings`)
- Run `pip install -r requirements.txt` before starting

## Commands
```bash
uvicorn app.main:app --reload   # development (port 8000)
pip install -r requirements.txt
```

## Environment
- Copy `.env.example` → `.env` for local dev
- Never commit `.env`
- API docs auto-generated at `http://localhost:8000/docs`
