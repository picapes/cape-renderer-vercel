# Rendering script example via python
import requests

# replace with your actual vercel url
api = "https://....vercel.app/" 

# this must be set in vercel dashboard under secrets as "PASSWORD"
password = "" 

files = {
    "cape": open("cape.png", "rb")
}

headers = {
    "password": password
}

response = requests.post(api, files=files, headers=headers)

print("Status:", response.status_code)

if response.status_code == 200:
    with open("out.png", "wb") as f:
        f.write(response.content)

    print("Saved as out.png")
else:
    print(response.text)
