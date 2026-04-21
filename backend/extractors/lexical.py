import re
from urllib.parse import urlparse

def extract_lexical_features(url: str):
    """
    Analyzes the lexical structure of the URL (20 pts).
    Features for XGBoost/LightGBM.
    """
    parsed_url = urlparse(url)
    
    features = {
        'url_length': len(url),
        'hostname_length': len(parsed_url.netloc),
        'path_length': len(parsed_url.path),
        'num_dots': url.count('.'),
        'num_hyphens': url.count('-'),
        'num_at_symbols': url.count('@'),
        'num_queries': len(parsed_url.query),
        'is_https': 1 if parsed_url.scheme == 'https' else 0,
        'has_ip_in_domain': int(bool(re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', parsed_url.netloc))),
        'is_suspicious_tld': int(parsed_url.netloc.endswith(('.XYZ', '.TOP', '.VIP', '.CLUB', '.ONLINE', '.SITE')))
    }
    
    # Simple risk calculation for MVP
    points = 20
    if features['has_ip_in_domain']: points -= 15
    if features['num_at_symbols'] > 0: points -= 10
    if not features['is_https']: points -= 5
    if features['num_hyphens'] > 2: points -= 5
    if features['url_length'] > 75: points -= 5
    
    points = max(0, points)
    
    return {
        "features": features,
        "score": points
    }
