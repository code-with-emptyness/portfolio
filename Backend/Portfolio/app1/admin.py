from django.contrib import admin
from .models import *
# Register your models here.
admin.site.site_header = "Webholic Coders Admin"   ## Top banner text on login & dashboard
admin.site.site_title = "Portfolio Admin"          ## Browser tab <title>
admin.site.index_title = "Manage Portfolio Data"   ## Subheading on the main dashboard



class ProjectScreenshotsInline(admin.TabularInline):
    model = ProjectScreenshots
    extra = 3

@admin.register(Projects)
class ProjectAdmin(admin.ModelAdmin):
    inlines = [ProjectScreenshotsInline]    
    
@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ("sender_name", "sender_email", "project_type", "received_date", "is_read", "is_replied")
    ## Columns shown in the /admin/ table

    list_filter = ("project_type", "is_read", "is_replied", "received_date")
    ## Sidebar filters to quickly find unread or unreplied enquiries

    list_editable = ("is_read", "is_replied")
    ## Toggle read/replied checkboxes right from the table list

    search_fields = ("sender_name", "sender_email", "sender_message")
    ## Search bar at the top of the table

    readonly_fields = ("sender_name", "sender_email", "project_type", "sender_message", "received_date")
    ## Keeps the visitor's original message read-only when you open it
    
    def has_add_permission(self,request):
        return False
    
    



admin.site.register([Skills,SiteProfile,Services,Dev_Process])
admin.site.register(ProjectScreenshots)



   
