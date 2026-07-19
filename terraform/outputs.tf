output "cluster_name" {

  value = module.eks.cluster_name

}

output "cluster_endpoint" {

  value = module.eks.cluster_endpoint

}

output "vpc_id" {

  value = module.vpc.vpc_id

}

output "user_service_repo" {

  value = aws_ecr_repository.user_service.repository_url

}

output "product_service_repo" {

  value = aws_ecr_repository.product_service.repository_url

}

output "order_service_repo" {

  value = aws_ecr_repository.order_service.repository_url

}