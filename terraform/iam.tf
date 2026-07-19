module "eks" {

  source = "terraform-aws-modules/eks/aws"

  version = "20.15.0"

  cluster_name = local.cluster_name

  cluster_version = var.cluster_version

  subnet_ids = module.vpc.private_subnets

  vpc_id = module.vpc.vpc_id

  enable_cluster_creator_admin_permissions = true

  eks_managed_node_groups = {

    default = {

      instance_types = [var.instance_type]

      desired_size = 2

      min_size = 2

      max_size = 4

    }

  }

}