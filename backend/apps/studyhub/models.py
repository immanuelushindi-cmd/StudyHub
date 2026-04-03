from django.db import models
from django.contrib.auth import get_user_model
User = get_user_model()

class Subject(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='subjects')
    name = models.CharField(max_length=100)
    color = models.CharField(max_length=7, default='#8B5CF6')
    emoji = models.CharField(max_length=10, default='📚')
    target_hours = models.FloatField(default=10)
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta: ordering = ['name']
    def __str__(self): return self.name

class StudySession(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='sessions')
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE, related_name='sessions', null=True, blank=True)
    duration_minutes = models.PositiveIntegerField()
    session_date = models.DateField()
    notes = models.TextField(blank=True)
    pomodoros = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta: ordering = ['-session_date', '-created_at']

class Task(models.Model):
    PRIORITY = [('low','Low'),('medium','Medium'),('high','High')]
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='tasks')
    subject = models.ForeignKey(Subject, on_delete=models.SET_NULL, null=True, blank=True, related_name='tasks')
    title = models.CharField(max_length=255)
    done = models.BooleanField(default=False)
    due_date = models.DateField(null=True, blank=True)
    priority = models.CharField(max_length=10, choices=PRIORITY, default='medium')
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta: ordering = ['done', '-priority', 'due_date']

class Achievement(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='achievements')
    title = models.CharField(max_length=100)
    description = models.TextField()
    icon = models.CharField(max_length=10)
    earned_at = models.DateTimeField(auto_now_add=True)
    class Meta: ordering = ['-earned_at']
