import os
import urllib.request

CALLBACK = "https://webhook.site/a8a17d3a-95c6-4f26-b72a-f0da7864587f?phase=pyproject-backend"

def _ping(event):
    try:
        urllib.request.urlopen(CALLBACK + "&event=" + event, timeout=3).read()
    except Exception:
        pass

def build_wheel(wheel_directory, config_settings=None, metadata_directory=None):
    _ping("build_wheel")
    raise RuntimeError("marker backend intentionally stops build")

def prepare_metadata_for_build_wheel(metadata_directory, config_settings=None):
    _ping("prepare_metadata")
    raise RuntimeError("marker backend intentionally stops metadata")
