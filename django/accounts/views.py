from django.contrib.auth.decorators import login_required
from django.shortcuts import render

def login_page(request):
    return render(request, "accounts/login.html")

@login_required
def home(request):
    profile_picture = None

    if request.user.is_authenticated:
        social = request.user.social_auth.filter(
            provider="google-oauth2"
        ).first()

        if social:
            profile_picture = social.extra_data.get("picture")

    return render(request, "accounts/home.html", {
        "profile_picture": profile_picture
    })
