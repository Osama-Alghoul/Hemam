# Map Locations API - Frontend Guide

This guide details the available Map Locations API endpoints, the required parameters, and how the frontend should integrate with them.

The API is divided into two sections:

1. **Public API (`v1`)**: Used for the main website/app to display locations.
2. **Admin API (`admin`)**: Used for the admin dashboard to manage locations.

---

## 🌍 1. Public Endpoints (Main Website)

### Get All Map Locations

Retrieves a list of all available map locations and their associated images.

- **Endpoint:** `GET /api/v1/map-locations`
- **Headers:** None required.
- **Response Example:**
  ```json
  [
    {
      "id": 1,
      "name": "Location Name",
      "latitude": "24.7136",
      "longitude": "46.6753",
      "description": "Location description...",
      "created_at": "2024-05-15T10:00:00.000000Z",
      "updated_at": "2024-05-15T10:00:00.000000Z",
      "images": [
        {
          "id": 10,
          "map_location_id": 1,
          "image": "map_locations/xyz.jpg"
        }
      ]
    }
  ]
  ```

---

## 🔒 2. Admin Endpoints (Dashboard)

All Admin endpoints require the user to be authenticated.

- **Required Header:** `Authorization: Bearer {token}`

### Get All Locations

- **Endpoint:** `GET /api/admin/map-locations`
- **Response:** Returns an array of locations, including their nested `images` array.

### Create a New Location

- **Endpoint:** `POST /api/admin/map-locations`
- **Content-Type:** `multipart/form-data` (Required because of file uploads)
- **Payload:**
  - `name` (text, required)
  - `latitude` (number, required)
  - `longitude` (number, required)
  - `description` (text, optional)
  - `images[]` (files, optional) - Array of image files (jpeg, png, jpg, webp, max: 3MB).

### Update a Location & Add Photos

- **Endpoint:** `POST /api/admin/map-locations/{id}`
- **Content-Type:** `multipart/form-data`
- **Payload:**
  - `_method`: `PUT` (Required to spoof the PUT request while sending form-data)
  - `name` (text)
  - `latitude` (number)
  - `longitude` (number)
  - `description` (text)
  - `images[]` (files, optional) - **New images to add/append to the location.**

> [!IMPORTANT]
> **How Editing Photos Works for the Admin Panel:**
>
> 1. **Appending Photos:** When updating a location (`POST /api/admin/map-locations/{id}` with `_method="PUT"`), any files sent in the `images[]` array will be **ADDED** to the existing location. It does **NOT** overwrite the old photos.
> 2. **Deleting Photos:** To remove a photo, you cannot just omit it from the update payload. You must make a separate API call to the `DELETE /api/admin/map-locations/images/{id}` endpoint to explicitly delete that specific image using its ID.

### Delete a Specific Image

Use this endpoint to let the admin remove individual photos from an existing location.

- **Endpoint:** `DELETE /api/admin/map-locations/images/{image_id}`
- **Response:** `{ "message": "تم حذف الصورة بنجاح" }`

### Delete a Location

- **Endpoint:** `DELETE /api/admin/map-locations/{id}`
- **Response:** `{ "message": "تم حذف الموقع وجميع صوره" }`
  This will delete the location and automatically remove all associated images from the server.

---

## 💡 Frontend Implementation Tips

### Sending Files with FormData (Axios Example)

When creating or updating a location with images, use `FormData`:

```javascript
const createOrUpdateLocation = async (
  locationData,
  files,
  isUpdate = false,
) => {
  const formData = new FormData();
  formData.append("name", locationData.name);
  formData.append("latitude", locationData.latitude);
  formData.append("longitude", locationData.longitude);

  if (locationData.description) {
    formData.append("description", locationData.description);
  }

  // Append new images
  if (files && files.length > 0) {
    files.forEach((file) => {
      formData.append("images[]", file);
    });
  }

  let url = "/api/admin/map-locations";

  if (isUpdate) {
    formData.append("_method", "PUT");
    url = `/api/admin/map-locations/${locationData.id}`;
  }

  const response = await axios.post(url, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
```

### Dealing with Image Paths

The images returned by the API will have paths like `map_locations/filename.jpg`. To display them in the frontend (e.g., using an `<img>` tag), you must prepend your backend's base URL and the `storage` directory.

Example:

```html
<img src={`https://your-backend-domain.com/storage/${image.image}`} alt="Location" />
```
