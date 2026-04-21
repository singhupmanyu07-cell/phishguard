def generate_shap_explanation(lexical_data, network_data, visual_data):
    """
    Simulates SHAP/LIME logic to explain why a domain was flagged.
    """
    all_details = []
    
    # Merge insights from the extractors
    if "details" in network_data:
        all_details.extend(network_data["details"])
        
    if "details" in visual_data:
            all_details.extend(visual_data["details"])
            
    # Add lexical heuristics
    l_score = lexical_data.get("score", 20)
    if l_score < 15:
        all_details.append("URL contains anomalous character structures (IP, excessive hyphens, etc.)")
        
    if l_score == 20 and network_data.get("score", 45) == 45 and visual_data.get("score", 35) == 35:
        all_details.append("Domain exhibits highly legitimate characteristics")
        
    return all_details
