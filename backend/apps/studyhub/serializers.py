# serializers.py
from rest_framework import serializers
from .models import Subject, StudySession, Task, Achievement

class SubjectSerializer(serializers.ModelSerializer):
    total_hours = serializers.SerializerMethodField()
    class Meta:
        model = Subject
        fields = ['id','name','color','emoji','target_hours','total_hours','created_at']
        read_only_fields = ['id','created_at']
    def get_total_hours(self, obj):
        total = sum(s.duration_minutes for s in obj.sessions.all())
        return round(total / 60, 1)

class SessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudySession
        fields = ['id','subject','duration_minutes','session_date','notes','pomodoros','created_at']
        read_only_fields = ['id','created_at']

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ['id','subject','title','done','due_date','priority','created_at']
        read_only_fields = ['id','created_at']

class AchievementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Achievement
        fields = ['id','title','description','icon','earned_at']
        read_only_fields = ['id','earned_at']
