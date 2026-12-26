package models

import (
	"encoding/json"
	"strings"
	"testing"
)

func TestUserJSONOmitsPasswordHash(t *testing.T) {
	u := User{ID: "1", Email: "alice@example.com", PasswordHash: "hashed-secret", Name: "Alice"}

	b, err := json.Marshal(u)
	if err != nil {
		t.Fatal(err)
	}

	s := string(b)
	if strings.Contains(s, "hashed-secret") {
		t.Errorf("password hash leaked into JSON: %s", s)
	}
	if !strings.Contains(s, "Alice") {
		t.Errorf("name field missing from JSON: %s", s)
	}
}
