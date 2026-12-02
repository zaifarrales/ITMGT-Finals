alter table products    enable row level security;
alter table orders      enable row level security;
alter table order_items enable row level security;

create policy "anyone may read products"
  on products for select to anon using (true);

grant select on products to anon;