# views.py
from rest_framework import generics, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Sum
from django.utils import timezone
from .models import Subject, StudySession, Task, Achievement
from .serializers import SubjectSerializer, SessionSerializer, TaskSerializer, AchievementSerializer

class SubjectListCreate(generics.ListCreateAPIView):
    serializer_class = SubjectSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Subject.objects.filter(user=self.request.user)
    def perform_create(self, s): s.save(user=self.request.user)

class SubjectDetail(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = SubjectSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Subject.objects.filter(user=self.request.user)

class SessionListCreate(generics.ListCreateAPIView):
    serializer_class = SessionSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return StudySession.objects.filter(user=self.request.user)
    def perform_create(self, s): s.save(user=self.request.user)

class TaskListCreate(generics.ListCreateAPIView):
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Task.objects.filter(user=self.request.user)
    def perform_create(self, s): s.save(user=self.request.user)

class TaskDetail(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Task.objects.filter(user=self.request.user)

class AchievementList(generics.ListAPIView):
    serializer_class = AchievementSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Achievement.objects.filter(user=self.request.user)

class DashboardStats(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def get(self, request):
        user = request.user
        sessions = StudySession.objects.filter(user=user)
        today = timezone.now().date()
        total_mins = sessions.aggregate(t=Sum('duration_minutes'))['t'] or 0
        today_mins = sessions.filter(session_date=today).aggregate(t=Sum('duration_minutes'))['t'] or 0
        tasks_done = Task.objects.filter(user=user, done=True).count()
        tasks_total = Task.objects.filter(user=user).count()
        return Response({
            'total_hours': round(total_mins / 60, 1),
            'today_hours': round(today_mins / 60, 1),
            'total_sessions': sessions.count(),
            'tasks_done': tasks_done,
            'tasks_total': tasks_total,
            'achievements': Achievement.objects.filter(user=user).count(),
        })
