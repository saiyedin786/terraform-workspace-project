variable "aws_region" {
  default = "ap-south-1"
}

variable "project_name" {
  default = "terraform-workspace-project"
}

variable "cluster_version" {
  default = "1.30"
}

variable "vpc_cidr" {
  default = "10.0.0.0/16"
}

variable "instance_type" {
  default = "t3.medium"
}