#!/bin/bash

ENV=$1

ACCOUNT_ID=$(aws sts get-caller-identity \
--query Account \
--output text)

REGION=ap-south-1

TAG=$(git rev-parse --short HEAD)

docker build \
-t ${ACCOUNT_ID}.dkr.ecr.${REGION}.amazonaws.com/${ENV}-user-service:${TAG} \
./app/user-service

docker build \
-t ${ACCOUNT_ID}.dkr.ecr.${REGION}.amazonaws.com/${ENV}-product-service:${TAG} \
./app/product-service

docker build \
-t ${ACCOUNT_ID}.dkr.ecr.${REGION}.amazonaws.com/${ENV}-order-service:${TAG} \
./app/order-service