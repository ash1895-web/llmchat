import json
from django.views.generic import TemplateView
from rest_framework.decorators import api_view
from rest_framework.response import Response

from ollama import chat

conversation = []

class StartPageView(TemplateView):
    template_name = "start_page.html"


@api_view(['POST'])
def hello(request):
    data = json.loads(request.body)
    prompt = data.get('prompt', '')
    conversation.append({'role': 'user', 'content': prompt})
    response = chat(
        model='gemma3:1b', 
        messages=conversation,
        options={
            'num_predict': 50,
        }
    )
    conversation.append({'role': 'assistant', 'content': response.message['content']})
    print(conversation)
    return Response(response.message['content'])

# {"prompt": "What do you think about AI?"}