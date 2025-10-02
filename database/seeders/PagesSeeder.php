<?php

namespace Database\Seeders;

use App\Models\Pages;
use Illuminate\Database\Seeder;

class PagesSeeder extends Seeder
{
    public function run(): void
    {
        // Criar 5 páginas fake para teste
        Pages::factory()->count(5)->create();

        // Criar páginas padrão
        Pages::create([
            'slug' => 'sobre-nos',
            'title' => 'Sobre Nós',
            'content' => [
                'banner' => [
                    'title' => 'Bem-vindo à nossa empresa',
                    'image' => 'banner-sobre.jpg',
                ],
                'sections' => [
                    [
                        'title' => 'Nossa História',
                        'text' => 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
                    ],
                    [
                        'title' => 'Nossa Missão',
                        'text' => 'Proporcionar os melhores serviços aos nossos clientes.',
                    ],
                ],
            ],
            'published' => true,
        ]);

        Pages::create([
            'slug' => 'contato',
            'title' => 'Contato',
            'content' => [
                'sections' => [
                    [
                        'title' => 'Fale Conosco',
                        'text' => 'Envie-nos uma mensagem através do formulário ou pelo e-mail contato@empresa.com',
                    ],
                ],
            ],
            'published' => true,
        ]);

        Pages::create([
            'slug' => 'politica-de-privacidade',
            'title' => 'Política de Privacidade',
            'content' => [
                'sections' => [
                    [
                        'title' => 'Privacidade',
                        'text' => 'Nós respeitamos a privacidade de nossos usuários e protegemos seus dados.',
                    ],
                ],
            ],
            'published' => true,
        ]);
    }
}
