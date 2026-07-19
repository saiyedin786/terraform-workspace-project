#!/bin/bash

kubectl apply -f namespace.yaml

kubectl apply -f configmap.yaml

kubectl apply -f user-deployment.yaml
kubectl apply -f user-service.yaml

kubectl apply -f product-deployment.yaml
kubectl apply -f product-service.yaml

kubectl apply -f order-deployment.yaml
kubectl apply -f order-service.yaml

kubectl apply -f pdb.yaml

kubectl apply -f hpa.yaml

kubectl apply -f ingress.yaml