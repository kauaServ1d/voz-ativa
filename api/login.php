<?php
declare(strict_types=1);
require __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Método não permitido.'], 405);
}
$d = bodyJson();
$login = trim((string) ($d['login'] ?? ''));
$password = (string) ($d['password'] ?? '');

$pdo = db();
$stmt = $pdo->prepare('SELECT * FROM users WHERE email = ? OR ra = ? LIMIT 1');
$stmt->execute([$login, $login]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password_hash'])) {
    jsonResponse(['error' => 'Usuário ou senha incorretos.'], 401);
}

startSession();
session_regenerate_id(true);
$_SESSION['user_id'] = (int) $user['id'];
jsonResponse(['user' => publicUser($user)]);
