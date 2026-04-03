from django.urls import path
from .views import SubjectListCreate, SubjectDetail, SessionListCreate, TaskListCreate, TaskDetail, AchievementList, DashboardStats
urlpatterns = [
    path('subjects/', SubjectListCreate.as_view()),
    path('subjects/<int:pk>/', SubjectDetail.as_view()),
    path('sessions/', SessionListCreate.as_view()),
    path('tasks/', TaskListCreate.as_view()),
    path('tasks/<int:pk>/', TaskDetail.as_view()),
    path('achievements/', AchievementList.as_view()),
    path('stats/', DashboardStats.as_view()),
]
