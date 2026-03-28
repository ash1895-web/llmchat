from django.views.generic import TemplateView
from rest_framework.response import Response
from rest_framework import serializers
from rest_framework.views import APIView
from ollama import chat

system_prompt = (
    "Always complete your responses in 75 words or less."
    "You are a helpful, friendly, and concise AI assistant. "
    "Answer the user's questions clearly and accurately. "
    "If you don't know something, say so honestly rather than guessing. "
    "Keep your responses well-structured and to the point."
)

class StartPageView(TemplateView):
    template_name = "start_page.html"


class MessageSerializer(serializers.Serializer):
    role = serializers.CharField()
    content = serializers.CharField()


class ChatAPIViewSerializer(serializers.Serializer):
    conversation = serializers.ListField(child=MessageSerializer())


class ChatAPIView(APIView):
    serializer_class = ChatAPIViewSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        conversation = serializer.validated_data['conversation']

        conversation.insert(0, {'role': 'system', 'content': system_prompt})

        response = chat(
            model='gemma3:1b',
            messages=conversation,
            options={
                'num_predict': 100,
            }
        )

        conversation.pop(0)  # Remove the system prompt from the conversation history

        conversation.append({'role': 'assistant', 'content': response.message.content})

        return Response(conversation)

