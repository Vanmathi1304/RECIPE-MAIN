import requests

BASE_URL = "http://127.0.0.1:5000"

def test_home():
    resp = requests.get(f"{BASE_URL}/")
    print("HOME / STATUS:", resp.status_code)
    print(resp.json())

def test_get_recipes(page=1, limit=5):
    resp = requests.get(f"{BASE_URL}/recipes", params={"page": page, "limit": limit})
    print(f"\nGET /recipes?page={page}&limit={limit} / STATUS:", resp.status_code)
    data = resp.json()
    print(f"Total recipes: {data.get('total')}")
    for r in data.get('data', []):
        print(f"- {r['title']} | Rating: {r.get('rating')} | Calories: {r.get('nutrients', {}).get('calories')}")

def test_search_recipes(title="", cuisine="", rating=None, total_time=None, calories=None):
    params = {}
    if title: params["title"] = title
    if cuisine: params["cuisine"] = cuisine
    if rating: params["rating"] = rating
    if total_time: params["total_time"] = total_time
    if calories: params["calories"] = calories

    resp = requests.get(f"{BASE_URL}/recipes/search", params=params)
    print(f"\nGET /recipes/search with {params} / STATUS:", resp.status_code)
    data = resp.json()
    print(f"Found {data.get('count')} recipes")
    for r in data.get('data', []):
        print(f"- {r['title']} | Rating: {r.get('rating')} | Calories: {r.get('nutrients', {}).get('calories')}")

if __name__ == "__main__":
    test_home()
    test_get_recipes()
    test_search_recipes(title="chicken", cuisine="Italian", rating=4)