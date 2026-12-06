-- {{DIM}} is replaced by scripts/setup.js: 256 for the local embedder, 1024 for voyage-4-lite.
create extension if not exists vector;

drop table if exists chunks;
create table chunks (
  id serial primary key,
  doc_id text not null,
  chunk_index int not null,
  content text not null,
  embedding vector({{DIM}}) not null,
  unique (doc_id, chunk_index)
);

-- An approximate nearest-neighbour index for cosine distance
create index chunks_embedding_idx on chunks using hnsw (embedding vector_cosine_ops);
