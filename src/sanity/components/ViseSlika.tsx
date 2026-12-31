import { useRef, useState } from "react";
import { Button, Card, Stack, Text } from "@sanity/ui";
import { ArrayOfObjectsInputProps, insert, setIfMissing, useClient } from "sanity";

// Dodaje u galeriju dugme (i zonu za prevlačenje) za više slika odjednom.
// Svaka slika postaje zasebna stavka tipa "medijaSlika".
export default function ViseSlika(props: ArrayOfObjectsInputProps) {
  const { onChange, readOnly, renderDefault } = props;
  const client = useClient({ apiVersion: "2024-01-01" });
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function upload(files: File[]) {
    const images = files.filter((file) => file.type.startsWith("image/"));
    if (readOnly || busy || images.length === 0) return;

    setBusy(true);
    const failed: string[] = [];

    // Jedna po jedna, da bi redosled ostao isti kao pri izboru
    for (const [i, file] of images.entries()) {
      setStatus(`Otpremanje ${i + 1} od ${images.length}...`);
      try {
        const asset = await client.assets.upload("image", file, {
          filename: file.name,
        });
        const item = {
          _type: "medijaSlika",
          _key: asset._id.replace(/[^a-zA-Z0-9]/g, "").slice(-12) + Date.now() + i,
          slika: {
            _type: "image",
            asset: { _type: "reference", _ref: asset._id },
          },
        };
        onChange([setIfMissing([]), insert([item], "after", [-1])]);
      } catch {
        failed.push(file.name);
      }
    }

    setStatus(failed.length ? `Nije otpremljeno: ${failed.join(", ")}` : "");
    setBusy(false);
  }

  return (
    <Stack space={3}>
      <Card
        border
        radius={2}
        padding={3}
        style={{ borderStyle: "dashed" }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          upload(Array.from(event.dataTransfer.files));
        }}
      >
        <Stack space={3}>
          <Button
            text="Izaberi više slika"
            mode="ghost"
            disabled={readOnly || busy}
            onClick={() => inputRef.current?.click()}
          />
          <Text size={1} muted align="center">
            {status || "ili ih prevucite ovde"}
          </Text>
        </Stack>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(event) => {
            upload(Array.from(event.target.files ?? []));
            event.target.value = "";
          }}
        />
      </Card>
      {renderDefault(props)}
    </Stack>
  );
}
