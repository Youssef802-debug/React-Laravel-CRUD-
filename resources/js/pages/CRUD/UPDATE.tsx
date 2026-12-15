import { useForm } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { update } from '@/actions/App/Http/Controllers/CRUDController';

type Person = {
    id: number;
    name: string;
    age: number;
    email: string;
    adress: string;
};

export default function UpdatePerson({ data }: { data: Person }) {
    const { data: formData, setData, put, processing, errors } = useForm({
        name: data.name,
        age: String(data.age),
        email: data.email,
        adress: data.adress,
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        put(update.url(data.id));
    }

    return (
        <form
            onSubmit={submit}
            className="w-full max-w-md rounded-xl border bg-card p-6 shadow-sm"
        >
            <div className="grid gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">Update person</h1>
                <p className="text-sm text-muted-foreground">Enter a name and age.</p>
            </div>

            <div className="mt-6 grid gap-6">
                <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        name="name"
                        onChange={(e) => setData('name', e.target.value)}
                    />
                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                        id="age"
                        type="number"
                        min="0"
                        value={formData.age}
                        name="age"
                        onChange={(e) => setData('age', e.target.value)}
                    />
                    {errors.age && <p className="text-sm text-red-500">{errors.age}</p>}
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        name="email"
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="adress">Adress</Label>
                    <Input
                        id="adress"
                        type="text"
                        value={formData.adress}
                        name="adress"
                        onChange={(e) => setData('adress', e.target.value)}
                    />
                    {errors.adress && <p className="text-sm text-red-500">{errors.adress}</p>}
                </div>
                        
               

                <Button type="submit" className="w-full" disabled={processing}>
                    Update
                </Button>
            </div>
        </form>
    );
}