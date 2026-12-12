from rest_framework.views import APIView
from rest_framework import status, generics
from rest_framework.response import Response

from .models import SiteProfile, Skills, Services, Dev_Process, Projects, Contact
from .serializers import (
    SiteProfileSerializer,
    SkillsSerializer,
    ServicesSerializer,
    DevProcessSerializer,
    ProjectListSerializer,
    ProjectDetailSerializer,
    ContactSerializer,
)


class PortfolioOverviewView(APIView):
    def get(self, request):
        profile = SiteProfile.objects.order_by("id").first()
        featured_projects = Projects.objects.filter(is_featured=True)[:3]
        return Response({
            "profile": SiteProfileSerializer(profile, context={"request": request}).data if profile else None,
            ## context={"request": request} converts "/media/..." into full "http://127.0.0.1:8000/media/..."
            "skills": SkillsSerializer(Skills.objects.all(), many=True, context={"request": request}).data,
            "services": ServicesSerializer(Services.objects.all(), many=True).data,
            "process": DevProcessSerializer(Dev_Process.objects.all(), many=True).data,
            "featured_projects": ProjectListSerializer(featured_projects, many=True, context={"request": request}).data,
            "contact_project_types": [
                {"value": value, "label": label} for value, label in Contact.project_type_Choice
            ],
        }, status=status.HTTP_200_OK)


class ProjectListView(generics.ListAPIView):
    """Lists all projects (GET /api/projects/), with optional ?category= and ?featured=true filters."""

    serializer_class = ProjectListSerializer

    def get_queryset(self):
        queryset = Projects.objects.all()
        category = self.request.query_params.get("category")      ## Reads ?category=Website from URL
        featured = self.request.query_params.get("featured")      ## Reads ?featured=true from URL

        if category and category.lower() != "all":
            queryset = queryset.filter(project_category__iexact=category)  ## Case-insensitive match
        if featured and featured.lower() == "true":
            queryset = queryset.filter(is_featured=True)

        return queryset       

class ProjectDetailView(generics.RetrieveAPIView):
    """Returns a single project + screenshots (GET /api/projects/<slug>/)."""

    queryset = Projects.objects.prefetch_related("screenshots")   ## Fetches screenshots in 1 extra SQL query
    serializer_class = ProjectDetailSerializer
    lookup_field = "slug"                                         ## Lookup by slug instead of numeric id         
    

class ContactCreateView(generics.CreateAPIView):
    """Receives POST /api/contact/ enquiries, validates them, and saves to Contact."""

    queryset = Contact.objects.all()
    serializer_class = ContactSerializer