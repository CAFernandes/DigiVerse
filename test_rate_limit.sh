#!/bin/bash
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiMC42OTMxMjg5NDQzNDgzOTUiLCJpYXQiOjE3NjA1NDExMzUsImV4cCI6MTc2MDU0NDczNX0.XTMvjtYuSlRf4kOFa4NF2AwrGzhf611j0TSEF6IFVwI"

echo "Fazendo 95 requisições para quase esgotar o limite..."
for i in {1..95}; do
  curl -s -o /dev/null -H "Authorization: Bearer $TOKEN" http://localhost:3000/
done

echo "Verificando status do rate limit:"
curl -s -I -H "Authorization: Bearer $TOKEN" http://localhost:3000/ | grep -i ratelimit

echo "Fazendo mais 2 requisições (deve exceder o limite):"
echo "Requisição 1:"
curl -s -w "%{http_code}\n" -H "Authorization: Bearer $TOKEN" http://localhost:3000/
echo "Requisição 2:"
curl -s -w "%{http_code}\n" -H "Authorization: Bearer $TOKEN" http://localhost:3000/
