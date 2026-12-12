from rest_framework import serializers
from .models import (
    SiteProfile,
    Skills,
    Services,
    Dev_Process,
    Projects,
    ProjectScreenshots,
    Contact,
)



class SiteProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteProfile
        fields = "__all__"


class SkillsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skills
        fields = "__all__"


class ServicesSerializer(serializers.ModelSerializer):
    class Meta:
        model = Services
        fields = "__all__" 


class DevProcessSerializer(serializers.ModelSerializer):
    class Meta:
        model = Dev_Process
        fields = "__all__"


class ProjectScreenshotSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectScreenshots
        fields = ("id", "image", "image_url", "caption", "display_order")
        ## Only expose the fields React needs for the screenshot gallery

class ProjectListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Projects
        fields = (
            "id",
            "slug",
            "project_name",
            "mini_bio",
            "display_order",
            "is_featured",
            "project_category",
            "status",
            "project_description",
            "project_image",
            "project_image_url",
            "project_url",
            "github_repo",
            "project_tags",
            "project_year",
            "project_technologies",
        )
        ## Lightweight serializer for Home & /projects cards (excludes heavy case-study paragraphs)
class ProjectDetailSerializer(serializers.ModelSerializer):
    screenshots = ProjectScreenshotSerializer(many=True, read_only=True)
    ## Uses related_name="screenshots" from ProjectScreenshots.project
    ## many=True -> returns a JSON array; read_only=True -> output only (GET)

    class Meta:
        model = Projects
        fields = (
            "id", "slug", "project_name", "mini_bio", "project_category",
            "status", "project_description", "project_image", "project_image_url",
            "project_url", "github_repo", "project_tags", "project_year",
            "project_technologies", "overview", "problem", "approach",
            "features", "screenshots",
        )

class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields = ("id", "sender_name", "sender_email", "project_type", "sender_message", "received_date")
        read_only_fields = ("id", "received_date")
        





