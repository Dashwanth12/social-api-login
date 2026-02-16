import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
    "https://grsuuvaajrichjsneumg.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdyc3V1dmFhanJpY2hqc25ldW1nIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEwMDc1MzYsImV4cCI6MjA4NjU4MzUzNn0.o1FfNzey3WoA0zHDg5Umiks7fOJaYbyfAvEE8Cf4Xw4"
)

export default supabase
