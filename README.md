# SOCD Chat — WhatsApp + ChatGPT

Interface de chat estilo WhatsApp com assistente inteligente (ChatGPT + busca de produtos em XML).

## Stack

| Camada    | Tecnologia                                    |
|-----------|-----------------------------------------------|
| Frontend  | React 18 + TypeScript + Vite                  |
| Estilo    | Tailwind CSS + shadcn/ui + Framer Motion      |
| Ícones    | Lucide React                                  |
| Backend   | Python Flask                                  |
| IA        | OpenAI GPT-3.5-turbo                          |

## Estrutura

```
WhatsAppChatGPT/
├── WhatsAppChatGPT/         # Backend Flask
│   ├── main.py
│   └── requirements.txt
└── frontend/                # Frontend React
    ├── src/
    │   ├── components/      # Componentes reutilizáveis
    │   ├── hooks/           # useChat, useAutoScroll
    │   ├── pages/           # ChatPage
    │   ├── types/           # Tipos TypeScript
    │   └── lib/             # Utilitários
    ├── package.json
    └── vite.config.ts
```

## Como executar

### 1. Build do frontend

```bash
cd frontend
npm install
npm run build
```

### 2. Backend Flask

```bash
cd WhatsAppChatGPT
pip install -r requirements.txt
export OPENAI_API_KEY="sua-chave-aqui"
python main.py
```

Acesse: http://localhost:8080

### Desenvolvimento (hot-reload)

Terminal 1 — Backend:
```bash
cd WhatsAppChatGPT && python main.py
```

Terminal 2 — Frontend (proxy para localhost:8080):
```bash
cd frontend && npm run dev
```

Acesse: http://localhost:3000

## Variáveis de ambiente

| Variável         | Descrição                  |
|------------------|----------------------------|
| `OPENAI_API_KEY` | Chave da API da OpenAI     |
