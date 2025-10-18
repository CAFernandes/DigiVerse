#!/bin/sh
set -e

echo "🚀 Starting Digimon API..."

# Wait for PostgreSQL to be ready
echo "⏳ Waiting for PostgreSQL..."
until pnpm prisma db execute --schema=./prisma/schema.prisma --stdin <<EOF
SELECT 1;
EOF
do
  echo "PostgreSQL is unavailable - sleeping"
  sleep 2
done

echo "✅ PostgreSQL is up and running!"

# Run migrations
echo "🔄 Running database migrations..."
pnpm prisma:migrate:deploy || pnpm prisma:migrate || {
  echo "⚠️  Migration failed, trying to push schema..."
  pnpm prisma db push --skip-generate
}

# Check if database needs seeding
echo "🌱 Checking if database needs seeding..."
DIGIMON_COUNT=$(pnpm prisma db execute --schema=./prisma/schema.prisma --stdin <<EOF | tail -n 1
SELECT COUNT(*) FROM "Digimon";
EOF
)

if [ "$DIGIMON_COUNT" = "0" ] || [ -z "$DIGIMON_COUNT" ]; then
  echo "📦 Database is empty, running seed..."
  pnpm db:seed
  echo "✅ Database seeded successfully!"
else
  echo "✅ Database already contains data ($DIGIMON_COUNT Digimons), skipping seed"
fi

# Start the application
echo "🎯 Starting application..."
exec "$@"
