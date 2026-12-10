import { createClient } from '@supabase/supabase-js'

const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_PUBLISHABLE_KEY)

async function call(name, body) {
    const { data, error } = await supabase.functions.invoke(name, {
        body,
    });

    if(error) {
        throw new Error(`${name} failed: ${error.message}`);
    }
    return data;
}

const [command, arg] = process.argv.slice(2)
 
// text → 768 numbers
if (command === 'embed') {
  const { embedding } = await call('embed', { input: arg })
  console.log(`${embedding.length} numbers: [${embedding.slice(0, 5).join(', ')}, ...]`)
}
