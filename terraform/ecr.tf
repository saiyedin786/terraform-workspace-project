resource "aws_ecr_repository" "user_service" {

  name = "${local.environment}-user-service"

  image_scanning_configuration {
    scan_on_push = true
  }

}

resource "aws_ecr_repository" "product_service" {

  name = "${local.environment}-product-service"

  image_scanning_configuration {
    scan_on_push = true
  }

}

resource "aws_ecr_repository" "order_service" {

  name = "${local.environment}-order-service"

  image_scanning_configuration {
    scan_on_push = true
  }

}