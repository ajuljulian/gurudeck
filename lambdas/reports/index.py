import json

def handler(event, context):
    claims = event.get("requestContext", {}).get("authorizer", {}).get("jwt", {}).get("claims", {})

    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps({
            "message": "reports lambda from Python",
            "path": event.get("rawPath"),
            "method": event.get("requestContext", {}).get("http", {}).get("method"),
            "user": {
                "sub": claims.get("sub"),
                "scope": claims.get("scope")
            }
        })
    }