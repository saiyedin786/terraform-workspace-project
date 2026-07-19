locals {

  environment = terraform.workspace

  cluster_name = "${var.project_name}-${local.environment}-eks"

  vpc_name = "${var.project_name}-${local.environment}-vpc"

}