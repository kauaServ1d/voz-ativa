<?php
// Conexão com o MySQL (PDO) e utilidades compartilhadas da API.
declare(strict_types=1);

function db(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }
    $configFile = __DIR__ . '/config.php';
    if (!file_exists($configFile)) {
        jsonResponse(['error' => 'Servidor não configurado: copie api/config.example.php para api/config.php.'], 500);
    }
    $c = require $configFile;
    $dsn = "mysql:host={$c['host']};dbname={$c['dbname']};charset={$c['charset']}";
    try {
        $pdo = new PDO($dsn, $c['user'], $c['pass'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Não foi possível conectar ao banco de dados.'], 500);
    }
    return $pdo;
}

function jsonResponse(array $data, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function bodyJson(): array
{
    $raw = file_get_contents('php://input');
    $data = json_decode($raw ?: '', true);
    return is_array($data) ? $data : [];
}

function startSession(): void
{
    if (session_status() === PHP_SESSION_NONE) {
        session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax']);
        session_start();
    }
}

function currentUserId(): ?int
{
    startSession();
    return isset($_SESSION['user_id']) ? (int) $_SESSION['user_id'] : null;
}

function requireUserId(): int
{
    $id = currentUserId();
    if ($id === null) {
        jsonResponse(['error' => 'Faça login para continuar.'], 401);
    }
    return $id;
}

/** Formato de usuário esperado pelo front-end. */
function publicUser(array $row): array
{
    return [
        'name' => $row['name'],
        'email' => $row['email'],
        'ra' => $row['ra'],
        'turma' => $row['turma'] ?? 'B',
        'serie' => $row['serie'] ?? '3º ano',
        'curso' => $row['curso'] ?? '',
        'periodo' => $row['periodo'] ?? '',
        'interests' => json_decode($row['interests'] ?? '[]', true) ?: [],
        'part' => $row['part'] ?? '',
        'news' => $row['news'] ?? '',
    ];
}
