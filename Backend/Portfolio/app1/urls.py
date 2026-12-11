from django.urls import path
from .views import (
    PortfolioOverviewView,
    ProjectListView,
    ProjectDetailView,
    ContactCreateView,
)

urlpatterns = [
    path("", PortfolioOverviewView.as_view(), name="portfolio-overview"),
    path("portfolio/", PortfolioOverviewView.as_view(), name="portfolio-overview"),  ## GET /api/portfolio/
    path("projects/", ProjectListView.as_view(), name="project-list"),               ## GET /api/projects/
    path("projects/<slug:slug>/", ProjectDetailView.as_view(), name="project-detail"), ## GET /api/projects/<slug>/
    path("contact/", ContactCreateView.as_view(), name="contact-create"),            ## POST /api/contact/
]