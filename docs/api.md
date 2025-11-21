### 1\. The Professional `api.md`
# 📡 API Reference

This document provides detailed information about the server-less API endpoints available in the NFT Gallery application.

The API acts as a secure proxy between the frontend client and the **Moralis Web3 Data API**, ensuring that sensitive API keys (`MORALIS_API_KEY`) are never exposed to the client-side browser.

## **NFT Endpoints**
### **Get Wallet NFTs**

Retrieves a list of NFTs owned by a specific wallet address. It normalizes metadata to ensure the consistent display of images and attributes.

\<span style="background-color: \#00C853; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 12px;"\>GET\</span\>   `/api/nfts`

#### **Query Parameters**

| Parameter | Type     | Required | Default | Description |
| :-------- | :------- | :------- | :------ | :---------- |
| `address` | `string` | **Yes** | -       | The EVM wallet address (0x...) to fetch NFTs for. |
| `chain`   | `string` | No       | `eth`   | The blockchain to query (e.g., `eth`, `polygon`, `bsc`). |

#### **Example Request**
**cURL**

```bash
curl -X GET "http://localhost:3000/api/nfts?address=0xEd...C544&chain=eth"
```

**JavaScript (Fetch)**

```javascript
const response = await fetch('/api/nfts?address=0xEd...C544');
const data = await response.json();
```
### **Response Format**

The endpoint returns a JSON object containing the synchronization status and a list of NFT assets.

> **Note:** The API strictly returns `application/json`.

#### **Success Response (200 OK)**

```json
{
  "status": "SYNCED",
  "page": 1,
  "page_size": 100,
  "cursor": null,
  "result": [
    {
      "token_address": "0xbc4ca0eda7647a8ab7c2061c2e118a18a936f13d",
      "token_id": "100",
      "amount": "1",
      "owner_of": "0xEd...C544",
      "token_hash": "b64...",
      "block_number_minted": "12345678",
      "contract_type": "ERC721",
      "name": "Bored Ape Yacht Club",
      "symbol": "BAYC",
      "token_uri": "ipfs://QmeSjSinHpPnmXmspMjwiXyN6zS4E9zccariGR3jxcaWtq/100",
      "metadata": "{\"image\":\"ipfs://...\",\"attributes\":[...]}",
      "normalized_metadata": {
        "name": "Bored Ape #100",
        "description": "The Bored Ape Yacht Club is a collection of 10,000 unique NFTs...",
        "image": "https://ipfs.moralis.io:2053/ipfs/Qm.../image.png",
        "attributes": [
           {
             "trait_type": "Fur",
             "value": "Robot"
           }
        ]
      }
    }
  ]
}
```

#### **Attribute Definitions**

| Attribute | Type | Description |
| :--- | :--- | :--- |
| `status` | `string` | The sync status of the wallet address (e.g., `SYNCED`, `SYNCING`). |
| `result` | `array` | An array of NFT objects. |
| `token_address` | `string` | The smart contract address of the NFT collection. |
| `token_id` | `string` | The unique identifier of the NFT within the contract. |
| `normalized_metadata` | `object` | **Key Field.** Moralis-processed metadata containing the usable `name`, `description`, and `image` URL. |

-----

### **Error Handling**

The API uses standard HTTP status codes to indicate the success or failure of an API request.

| Code | Status | Description |
| :--- | :--- | :--- |
| **200** | `OK` | Everything worked as expected. |
| **400** | `Bad Request` | The `address` parameter is missing or invalid. |
| **500** | `Server Error` | Moralis API failed to respond or the server key is misconfigured. |

**Error Response Example:**

```json
{
  "error": "Missing wallet address"
}
```

-----

## **Implementation Details**

For developers contributing to the backend logic, the route handler is located at:

`app/api/nfts/route.ts`

It utilizes the **Next.js App Router** conventions. To prevent rate-limiting issues in development, consider caching responses if high traffic is expected.
