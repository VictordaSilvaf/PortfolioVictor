<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Pages>
 */
class PagesFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = $this->faker->sentence(3);

        return [
            'slug' => Str::slug($title),
            'title' => $title,
            'content' => [
                'banner' => [
                    'title' => $this->faker->sentence(4),
                    'image' => 'banner-'.$this->faker->word().'.jpg',
                ],
                'sections' => [
                    [
                        'title' => 'Quem somos',
                        'text' => $this->faker->paragraph(3),
                    ],
                    [
                        'title' => 'Nossa missão',
                        'text' => $this->faker->paragraph(2),
                    ],
                ],
            ],
            'published' => $this->faker->boolean(80),
        ];
    }
}
