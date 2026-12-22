<?php
declare(strict_types=1);
require __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Método não permitido.'], 405);
}
$d = bodyJson();
$name = trim((string) ($d['name'] ?? ''));
$email = trim((string) ($d['email'] ?? ''));
$ra = trim((string) ($d['ra'] ?? ''));
$password = (string) ($d['password'] ?? '');

if ($name === '' || $ra === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['error' => 'Preencha nome, e-mail válido e RA.'], 422);
}
if (strlen($password) < 6) {
    jsonResponse(['error' => 'A senha precisa ter pelo menos 6 caracteres.'], 422);
}

$pdo = db();
$stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? OR ra = ? LIMIT 1');
$stmt->execute([$email, $ra]);
if ($stmt->fetch()) {
    jsonResponse(['error' => 'Já existe cadastro com esse e-mail ou RA.'], 409);
}

$hash = password_hash($password, PASSWORD_DEFAULT);
$stmt = $pdo->prepare('INSERT INTO users (name, email, ra, password_hash) VALUES (?, ?, ?, ?)');
$stmt->execute([$name, $email, $ra, $hash]);
$id = (int) $pdo->lastInsertId();

startSession();
session_regenerate_id(true);
$_SESSION['user_id'] = $id;

$stmt = $pdo->prepare('SELECT * FROM users WHERE id = ?');
$stmt->execute([$id]);
jsonResponse(['user' => publicUser($stmt->fetch())], 201);
