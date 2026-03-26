import json
from django.views.generic import TemplateView
from rest_framework.decorators import api_view
from rest_framework.response import Response

from ollama import chat

system_prompt = (
    "You are a helpful, friendly, and concise AI assistant. "
    "Answer the user's questions clearly and accurately. "
    "If you don't know something, say so honestly rather than guessing. "
    "Keep your responses well-structured and to the point."
    "Always complete your responses."
)

class StartPageView(TemplateView):
    template_name = "start_page.html"


@api_view(['POST'])
def hello(request):
    data = json.loads(request.body)

    data.insert(0, {'role': 'system', 'content': system_prompt})

    response = chat(
        model='gemma3:1b', 
        messages=data,
        options={
            'num_predict': -2,
        }
    )

    data.pop(0)  # Remove the system prompt from the conversation history

    data.append({'role': 'assistant', 'content': response.message.content})

    return Response(data)
