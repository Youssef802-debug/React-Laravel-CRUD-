import { useForm } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function AddPerson() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        age: '',
        email: '',
        adress: '',
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        post('/Create/add');
    }

    return (
        <form
        method="post"
        action="/create/add"
            onSubmit={submit}
            className="w-full max-w-md rounded-xl border bg-card p-6 shadow-sm"
        >
            <div className="grid gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">Add person</h1>
                <p className="text-sm text-muted-foreground">Enter a name and age.</p>
            </div>

            <div className="mt-6 grid gap-6">
                <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                        id="name"
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                    />
                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="age">age</Label>
                    <Input
                        id="age"
                        type="number"
                        min="0"
                        value={data.age}
                        onChange={(e) => setData('age', e.target.value)}
                    />
                    {errors.age && <p className="text-sm text-red-500">{errors.age}</p>}
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    
                    {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="adress">Address</Label>
                    <Input
                        id="adress"
                        type="text"
                        value={data.adress}
                        onChange={(e) => setData('adress', e.target.value)}
                    />
                    {errors.adress && <p className="text-sm text-red-500">{errors.adress}</p>}
                </div>
            </div>
             <Button type="submit" className="w-full" disabled={processing}>
                    add
                </Button>
        </form>
    );
}
    