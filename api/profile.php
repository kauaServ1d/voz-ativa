<?php
declare(strict_types=1);
require __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Método não permitido.'], 405);
}
$id = requireUserId();
$d = bodyJson();
$interests = array_slice(array_map('strval', (array) ($d['interests'] ?? [])), 0, 5);

$stmt = db()->prepare(
    'UPDATE users SET name = ?, turma = ?, serie = ?, curso = ?, periodo = ?, interests = ?, part = ?, news = ? WHERE id = ?'
);
$stmt->execute([
    trim((string) ($d['name'] ?? '')) ?: 'Estudante',
    (string) ($d['turma'] ?? ''),
    (string) ($d['serie'] ?? ''),
    (string) ($d['curso'] ?? ''),
    (string) ($d['periodo'] ?? ''),
    json_encode($interests, JSON_UNESCAPED_UNICODE),
    (string) ($d['part'] ?? ''),
    (string) ($d['news'] ?? ''),
    $id,
]);
jsonResponse(['ok' => true]);
