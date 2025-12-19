#!/usr/bin/env python3
"""Fetch the public HTTPS URL from the local ngrok instance."""

import json
import sys
from urllib.request import urlopen
from urllib.error import URLError

NGROK_API = "http://127.0.0.1:4040/api/tunnels"


def main() -> int:
    try:
        with urlopen(NGROK_API) as response:
            data = json.load(response)
    except URLError as err:
        print("Could not get ngrok URL (is ngrok running?):", err)
        return 1
    except Exception as err:  # pragma: no cover
        print("Error reading ngrok response:", err)
        return 1

    tunnels = data.get("tunnels", [])
    https_urls = [t.get("public_url") for t in tunnels if t.get("proto") == "https"]

    if https_urls:
        print("Public URL:", https_urls[0])
        return 0
    if tunnels:
        print("Tunnels:", [t.get("public_url") for t in tunnels])
        return 0

    print("No tunnels found. Is ngrok running?")
    return 1


if __name__ == "__main__":
    sys.exit(main())
