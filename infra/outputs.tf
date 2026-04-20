output "api_endpoint" {
  value = aws_apigatewayv2_api.this.api_endpoint
}

output "users_url" {
  value = "${aws_apigatewayv2_api.this.api_endpoint}/users"
}

output "reports_url" {
  value = "${aws_apigatewayv2_api.this.api_endpoint}/reports"
}