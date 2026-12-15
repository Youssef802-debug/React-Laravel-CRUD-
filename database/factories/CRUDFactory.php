<?php

namespace Database\Factories;

use App\Models\CRUD;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<CRUD>
 */
class CRUDFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->name(),
            'age' => $this->faker->numberBetween(18, 65),
            'email' => $this->faker->unique()->safeEmail(),
            'adress' => $this->faker->address(),
        ];
    }
}
