# Exercise 3.11 - Kubernetes deployment diagram

The diagram (diagram.mmd, Mermaid) shows a Kubernetes deployment spread over 3 host machines, running 2 applications, with the developers own computer connected through kubectl and HTTP traffic coming in from the internet.

Labelled Kubernetes concepts: Pod, Cluster, Container, Service, Volume (all five are labelled).

- Cluster: one Kubernetes cluster spanning 3 nodes (host machines).
- Node 1: control-plane + the example application (frontend Pod + backend Pod, each a Container), a Service exposing the frontend, and a PersistentVolume for Postgres.
- Node 2: a second replica of the example application (frontend Pod + backend Pod) and the Postgres Pod with its Volume.
- Node 3: the bloglist application (client Pod + server Pod + MongoDB Pod with its Volume) and a Service exposing it.
- The developers own computer (laptop) talks to the cluster API with kubectl; users reach both applications over HTTP from the internet through a LoadBalancer/Ingress Service.

At least 3 machines are utilised (nodes 1, 2 and 3 all run application Pods).
