import whois
import dns.resolver
from datetime import datetime
import socket

def extract_network_features(url: str):
    """
    Network Analysis (45 pts): Domain age and DNS anomalies.
    """
    from urllib.parse import urlparse
    domain = urlparse(url).netloc.split(':')[0]
    
    features = {
        'domain_registered_days': 0,
        'has_mx_record': 0,
        'dns_resolution_time': 0,
        'is_live': 0
    }
    
    points = 45
    details = []

    try:
        ip = socket.gethostbyname(domain)
        features['is_live'] = 1
    except socket.gaierror:
        points -= 20
        details.append("Domain does not resolve to an IP")

    try:
        w = whois.whois(domain)
        creation_date = w.creation_date
        if type(creation_date) is list:
            creation_date = creation_date[0]
            
        if creation_date:
            days_old = (datetime.now() - creation_date).days
            features['domain_registered_days'] = days_old
            if days_old < 30:
                points -= 25
                details.append(f"Domain is very young ({days_old} days)")
            elif days_old < 180:
                points -= 10
                details.append(f"Domain is relatively new ({days_old} days)")
        else:
             points -= 15
             details.append("Could not retrieve domain age")
    except Exception:
        points -= 5 # Mild penalty because some legit TLDs fail python-whois parsing
        details.append("WHOIS lookup failed (Often indicates suspicious/hidden registration, but sometimes parsing errors)")

    try:
        dns.resolver.resolve(domain, 'MX')
        features['has_mx_record'] = 1
    except Exception:
        points -= 10
        details.append("No MX (Mail) records found for domain")

    return {
        "features": features,
        "score": max(0, points),
        "details": details
    }
